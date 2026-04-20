/**
 * ============================================================
 *  RESUME BUILDER - Node.js Backend (Bridge Layer)
 *  Express.js | child_process | REST API
 * ============================================================
 */

const express    = require('express');
const { spawn }  = require('child_process');
const path       = require('path');
const fs         = require('fs');
const cors       = require('cors');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve the frontend from /public
app.use(express.static(path.join(__dirname, '../public')));

// Path to compiled C++ executable
const CPP_EXECUTABLE = path.join(__dirname, '../cpp/resume_builder');

// Path where C++ saves resume JSON
const RESUME_OUTPUT_FILE = path.join(__dirname, '../cpp/resume_output.json');

// ── Utility: Validate required fields ──────────────────────
function validateResumeInput(data) {
    const errors = [];

    if (!data.name || data.name.trim() === '')
        errors.push('Name is required');
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        errors.push('Valid email is required');
    if (!data.phone || data.phone.trim() === '')
        errors.push('Phone is required');
    if (!data.education || data.education.length === 0)
        errors.push('At least one education entry is required');

    return errors;
}

// ── POST /generate-resume ───────────────────────────────────
// Receives JSON from frontend → passes to C++ → returns result
app.post('/generate-resume', (req, res) => {
    const resumeData = req.body;

    // Validate input
    const validationErrors = validateResumeInput(resumeData);
    if (validationErrors.length > 0) {
        return res.status(400).json({
            success: false,
            errors: validationErrors
        });
    }

    // Check if C++ executable exists
    if (!fs.existsSync(CPP_EXECUTABLE)) {
        return res.status(500).json({
            success: false,
            error: 'C++ executable not found. Please compile first: g++ -o cpp/resume_builder cpp/resume_builder.cpp'
        });
    }

    // Serialize input to JSON string for C++
    const inputJson = JSON.stringify(resumeData);

    // Spawn C++ process
    const cppProcess = spawn(CPP_EXECUTABLE, [], {
        cwd: path.join(__dirname, '../cpp')
    });

    let stdoutData = '';
    let stderrData = '';

    // Write JSON to C++ stdin
    cppProcess.stdin.write(inputJson);
    cppProcess.stdin.end();

    // Collect stdout (C++ JSON output)
    cppProcess.stdout.on('data', (chunk) => {
        stdoutData += chunk.toString();
    });

    // Collect stderr (C++ debug/error logs)
    cppProcess.stderr.on('data', (chunk) => {
        stderrData += chunk.toString();
        console.log('[C++ STDERR]', chunk.toString().trim());
    });

    // Handle process exit
    cppProcess.on('close', (code) => {
        if (code !== 0) {
            console.error('[Node.js] C++ process exited with code:', code);
            return res.status(500).json({
                success: false,
                error: 'C++ processing failed',
                details: stderrData
            });
        }

        // Parse JSON output from C++
        try {
            const resumeJson = JSON.parse(stdoutData.trim());
            console.log('[Node.js] Resume generated successfully for:', resumeJson.user?.name);

            return res.status(200).json({
                success: true,
                message: 'Resume generated successfully',
                resume: resumeJson
            });
        } catch (parseErr) {
            console.error('[Node.js] JSON parse error:', parseErr.message);
            return res.status(500).json({
                success: false,
                error: 'Failed to parse C++ output',
                raw: stdoutData
            });
        }
    });

    // Handle spawn errors
    cppProcess.on('error', (err) => {
        console.error('[Node.js] Spawn error:', err.message);
        return res.status(500).json({
            success: false,
            error: 'Failed to start C++ process: ' + err.message
        });
    });
});

// ── GET /resume ─────────────────────────────────────────────
// Returns the last saved resume JSON from file
app.get('/resume', (req, res) => {
    if (!fs.existsSync(RESUME_OUTPUT_FILE)) {
        return res.status(404).json({
            success: false,
            error: 'No resume found. Please generate one first.'
        });
    }

    try {
        const data = fs.readFileSync(RESUME_OUTPUT_FILE, 'utf8');
        const resumeJson = JSON.parse(data);
        return res.status(200).json({
            success: true,
            resume: resumeJson
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            error: 'Failed to read resume file: ' + err.message
        });
    }
});

// ── GET / ───────────────────────────────────────────────────
// Serve the main HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ── 404 Handler ─────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// ── Global Error Handler ────────────────────────────────────
app.use((err, req, res, next) => {
    console.error('[Node.js] Unhandled error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
});

// ── Start Server ────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`✅ Resume Builder server running at http://localhost:${PORT}`);
    console.log(`📁 Serving frontend from: /public`);
    console.log(`🔧 C++ executable: ${CPP_EXECUTABLE}`);
});

module.exports = app;
