/*
 * Resume Builder - C++ Core Engine
 *
 * Step 1  Personal   : name, email, phone, address,
 *                      linkedin, github, jobTitle, summary
 * Step 2  Education  : degree, institution, year, grade
 * Step 3  Experience : jobTitle, company, duration, description
 * Step 4  Projects   : title, role, duration, tech,
 *                      description, link
 * Step 5  Extras     : skills[], certificates[], achievements[],
 *                      languages[], extraCurricular[],
 *                      hobbies[], references[], declaration
 *
 * OOP Design | File Handling | JSON I/O via stdin/stdout
 */

#include <iostream>
#include <fstream>
#include <string>
#include <vector>
#include <stdexcept>


// JSON utility functions

// Escape special characters so the output is valid JSON
std::string je(const std::string& s) {
    std::string o;
    for (char c : s) {
        switch (c) {
            case '"':  o += "\\\""; break;
            case '\\': o += "\\\\"; break;
            case '\n': o += "\\n";  break;
            case '\r': o += "\\r";  break;
            case '\t': o += "\\t";  break;
            default:   o += c;
        }
    }
    return o;
}

// Build a single JSON field: "key":"value"
std::string jf(const std::string& k, const std::string& v) {
    return "\"" + k + "\":\"" + je(v) + "\"";
}

// Read the value of a string field from a JSON string
// Example: extractStr(json, "name") returns the value of "name":"..."
std::string extractStr(const std::string& json, const std::string& key) {
    std::string needle = "\"" + key + "\":\"";
    size_t pos = json.find(needle);
    if (pos == std::string::npos) return "";
    pos += needle.size();

    std::string result;
    bool esc = false;
    for (size_t i = pos; i < json.size(); ++i) {
        char c = json[i];
        if (esc) {
            switch (c) {
                case '"':  result += '"';  break;
                case '\\': result += '\\'; break;
                case 'n':  result += '\n'; break;
                case 'r':  result += '\r'; break;
                case 't':  result += '\t'; break;
                default:   result += c;
            }
            esc = false;
        } else if (c == '\\') {
            esc = true;
        } else if (c == '"') {
            break;
        } else {
            result += c;
        }
    }
    return result;
}

// Extract an array of JSON objects from a key: "key":[{...},{...}]
std::vector<std::string> extractObjArray(const std::string& json, const std::string& key) {
    std::vector<std::string> items;
    std::string needle = "\"" + key + "\":[";
    size_t pos = json.find(needle);
    if (pos == std::string::npos) return items;
    pos += needle.size();

    int depth = 1;
    size_t objStart = std::string::npos;

    for (size_t i = pos; i < json.size() && depth > 0; ++i) {
        char c = json[i];
        if (c == '{') {
            if (depth == 1) objStart = i;
            ++depth;
        } else if (c == '}') {
            --depth;
            if (depth == 1 && objStart != std::string::npos) {
                items.push_back(json.substr(objStart, i - objStart + 1));
                objStart = std::string::npos;
            }
        } else if (c == ']' && depth == 1) {
            break;
        }
    }
    return items;
}

// Extract an array of plain strings from a key: "key":["a","b"]
std::vector<std::string> extractStrArray(const std::string& json, const std::string& key) {
    std::vector<std::string> items;
    std::string needle = "\"" + key + "\":[";
    size_t pos = json.find(needle);
    if (pos == std::string::npos) return items;
    pos += needle.size();

    bool inStr = false;
    std::string cur;
    for (size_t i = pos; i < json.size(); ++i) {
        char c = json[i];
        if (!inStr && c == '"')      { inStr = true; cur = ""; }
        else if (inStr && c == '"')  { items.push_back(cur); inStr = false; }
        else if (inStr)              { cur += c; }
        else if (!inStr && c == ']') { break; }
    }
    return items;
}

// Convert a vector of strings to a JSON array: ["a","b","c"]
std::string strVecToJSON(const std::vector<std::string>& v) {
    std::string r = "[";
    for (size_t i = 0; i < v.size(); ++i) {
        if (i > 0) r += ",";
        r += "\"" + je(v[i]) + "\"";
    }
    return r + "]";
}


// Classes - one per resume section

// User class - stores personal contact details (Step 1)
class User {
private:
    std::string name;
    std::string email;
    std::string phone;
    std::string address;
    std::string linkedin;
    std::string github;
    std::string jobTitle;
    std::string summary;

public:
    User() {}

    // Setters
    void setName(const std::string& v)     { name = v; }
    void setEmail(const std::string& v)    { email = v; }
    void setPhone(const std::string& v)    { phone = v; }
    void setAddress(const std::string& v)  { address = v; }
    void setLinkedin(const std::string& v) { linkedin = v; }
    void setGithub(const std::string& v)   { github = v; }
    void setJobTitle(const std::string& v) { jobTitle = v; }
    void setSummary(const std::string& v)  { summary = v; }

    // Getters
    std::string getName()     const { return name; }
    std::string getEmail()    const { return email; }
    std::string getJobTitle() const { return jobTitle; }

    std::string toJSON() const {
        return "{"
            + jf("name",     name)     + ","
            + jf("email",    email)    + ","
            + jf("phone",    phone)    + ","
            + jf("address",  address)  + ","
            + jf("linkedin", linkedin) + ","
            + jf("github",   github)   + ","
            + jf("jobTitle", jobTitle) + ","
            + jf("summary",  summary)
            + "}";
    }
};

// Education class - stores one academic qualification entry (Step 2)
class Education {
private:
    std::string degree;
    std::string institution;
    std::string year;
    std::string grade;

public:
    Education(const std::string& deg, const std::string& inst,
              const std::string& yr,  const std::string& gr)
        : degree(deg), institution(inst), year(yr), grade(gr) {}

    std::string toJSON() const {
        return "{"
            + jf("degree",      degree)      + ","
            + jf("institution", institution) + ","
            + jf("year",        year)        + ","
            + jf("grade",       grade)
            + "}";
    }
};

// Experience class - stores one work/internship entry (Step 3)
class Experience {
private:
    std::string jobTitle;
    std::string company;
    std::string duration;
    std::string description;

public:
    Experience(const std::string& t, const std::string& c,
               const std::string& d, const std::string& desc)
        : jobTitle(t), company(c), duration(d), description(desc) {}

    std::string toJSON() const {
        return "{"
            + jf("jobTitle",    jobTitle)    + ","
            + jf("company",     company)     + ","
            + jf("duration",    duration)    + ","
            + jf("description", description)
            + "}";
    }
};

// Project class - stores one academic or personal project (Step 4)
// Fields: title, role, duration, tech stack, description, GitHub link
class Project {
private:
    std::string title;
    std::string role;
    std::string duration;
    std::string tech;
    std::string description;
    std::string link;

public:
    Project() {}

    void setTitle(const std::string& v)       { title = v; }
    void setRole(const std::string& v)        { role = v; }
    void setDuration(const std::string& v)    { duration = v; }
    void setTech(const std::string& v)        { tech = v; }
    void setDescription(const std::string& v) { description = v; }
    void setLink(const std::string& v)        { link = v; }

    std::string toJSON() const {
        return "{"
            + jf("title",       title)       + ","
            + jf("role",        role)        + ","
            + jf("duration",    duration)    + ","
            + jf("tech",        tech)        + ","
            + jf("description", description) + ","
            + jf("link",        link)
            + "}";
    }
};

// Certificate class - stores one certification or course (Step 5)
class Certificate {
private:
    std::string name;
    std::string issuer;
    std::string date;
    std::string credentialId;

public:
    Certificate() {}

    void setName(const std::string& v)         { name = v; }
    void setIssuer(const std::string& v)        { issuer = v; }
    void setDate(const std::string& v)          { date = v; }
    void setCredentialId(const std::string& v)  { credentialId = v; }

    std::string toJSON() const {
        return "{"
            + jf("name",         name)         + ","
            + jf("issuer",       issuer)        + ","
            + jf("date",         date)          + ","
            + jf("credentialId", credentialId)
            + "}";
    }
};

// Achievement class - stores one award or achievement (Step 5)
class Achievement {
private:
    std::string title;
    std::string organisation;
    std::string year;
    std::string description;

public:
    Achievement() {}

    void setTitle(const std::string& v)        { title = v; }
    void setOrganisation(const std::string& v) { organisation = v; }
    void setYear(const std::string& v)         { year = v; }
    void setDescription(const std::string& v)  { description = v; }

    std::string toJSON() const {
        return "{"
            + jf("title",        title)        + ","
            + jf("organisation", organisation) + ","
            + jf("year",         year)         + ","
            + jf("description",  description)
            + "}";
    }
};

// Language class - stores one known language with proficiency (Step 5)
class Language {
private:
    std::string language;
    std::string proficiency; // Native / Fluent / Professional / Intermediate / Basic

public:
    Language() {}

    void setLanguage(const std::string& v)    { language = v; }
    void setProficiency(const std::string& v) { proficiency = v; }

    std::string toJSON() const {
        return "{"
            + jf("language",    language)    + ","
            + jf("proficiency", proficiency)
            + "}";
    }
};

// ExtraCurricular class - stores one extracurricular activity (Step 5)
class ExtraCurricular {
private:
    std::string activity;
    std::string organisation;
    std::string duration;
    std::string description;

public:
    ExtraCurricular() {}

    void setActivity(const std::string& v)     { activity = v; }
    void setOrganisation(const std::string& v) { organisation = v; }
    void setDuration(const std::string& v)     { duration = v; }
    void setDescription(const std::string& v)  { description = v; }

    std::string toJSON() const {
        return "{"
            + jf("activity",     activity)     + ","
            + jf("organisation", organisation) + ","
            + jf("duration",     duration)     + ","
            + jf("description",  description)
            + "}";
    }
};

// Reference class - stores one professional reference (Step 5)
class Reference {
private:
    std::string refName;
    std::string designation;
    std::string organisation;
    std::string email;
    std::string phone;

public:
    Reference() {}

    void setRefName(const std::string& v)      { refName = v; }
    void setDesignation(const std::string& v)  { designation = v; }
    void setOrganisation(const std::string& v) { organisation = v; }
    void setEmail(const std::string& v)        { email = v; }
    void setPhone(const std::string& v)        { phone = v; }

    std::string toJSON() const {
        return "{"
            + jf("refName",      refName)      + ","
            + jf("designation",  designation)  + ","
            + jf("organisation", organisation) + ","
            + jf("email",        email)        + ","
            + jf("phone",        phone)
            + "}";
    }
};

// Resume class - aggregates all sections and generates final JSON output
class Resume {
private:
    User                         user;
    std::string                  templateName;
    std::vector<Education>       educations;
    std::vector<Experience>      experiences;
    std::vector<Project>         projects;
    std::vector<std::string>     skills;
    std::vector<Certificate>     certificates;
    std::vector<Achievement>     achievements;
    std::vector<Language>        languages;
    std::vector<ExtraCurricular> extraCurriculars;
    std::vector<std::string>     hobbies;
    std::vector<Reference>       references;
    std::string                  declaration;

public:
    Resume() : templateName("classic") {}

    // Setters
    void setUser(const User& u)               { user = u; }
    void setTemplate(const std::string& t)    { templateName = t; }
    void setDeclaration(const std::string& d) { declaration = d; }

    void addEducation(const Education& e)             { educations.push_back(e); }
    void addExperience(const Experience& e)           { experiences.push_back(e); }
    void addProject(const Project& p)                 { projects.push_back(p); }
    void addSkill(const std::string& s)               { skills.push_back(s); }
    void addCertificate(const Certificate& c)         { certificates.push_back(c); }
    void addAchievement(const Achievement& a)         { achievements.push_back(a); }
    void addLanguage(const Language& l)               { languages.push_back(l); }
    void addExtraCurricular(const ExtraCurricular& e) { extraCurriculars.push_back(e); }
    void addHobby(const std::string& h)               { hobbies.push_back(h); }
    void addReference(const Reference& r)             { references.push_back(r); }

    // Serialize a vector of objects to a JSON array
    template<typename T>
    std::string vecToJSON(const std::vector<T>& v) const {
        std::string r = "[";
        for (size_t i = 0; i < v.size(); ++i) {
            if (i > 0) r += ",";
            r += v[i].toJSON();
        }
        return r + "]";
    }

    // Build the complete resume JSON string
    std::string toJSON() const {
        std::string j = "{";
        j += "\"user\":"            + user.toJSON()               + ",";
        j += "\"template\":\""      + je(templateName)            + "\",";
        j += "\"education\":"       + vecToJSON(educations)       + ",";
        j += "\"experience\":"      + vecToJSON(experiences)      + ",";
        j += "\"projects\":"        + vecToJSON(projects)         + ",";
        j += "\"skills\":"          + strVecToJSON(skills)        + ",";
        j += "\"certificates\":"    + vecToJSON(certificates)     + ",";
        j += "\"achievements\":"    + vecToJSON(achievements)     + ",";
        j += "\"languages\":"       + vecToJSON(languages)        + ",";
        j += "\"extraCurricular\":" + vecToJSON(extraCurriculars) + ",";
        j += "\"hobbies\":"         + strVecToJSON(hobbies)       + ",";
        j += "\"references\":"      + vecToJSON(references)       + ",";
        j += "\"declaration\":\""   + je(declaration)             + "\"";
        j += "}";
        return j;
    }

    // Save the resume JSON to a file on disk
    void saveToFile(const std::string& filename) const {
        std::ofstream out(filename);
        if (!out.is_open())
            throw std::runtime_error("Cannot write file: " + filename);
        out << toJSON();
        out.close();
    }

    // Print a short summary to stderr for debugging
    void printSummary() const {
        std::cerr << "Resume built for : " << user.getName()          << std::endl;
        std::cerr << "Job title        : " << user.getJobTitle()      << std::endl;
        std::cerr << "Email            : " << user.getEmail()         << std::endl;
        std::cerr << "Education        : " << educations.size()       << std::endl;
        std::cerr << "Experience       : " << experiences.size()      << std::endl;
        std::cerr << "Projects         : " << projects.size()         << std::endl;
        std::cerr << "Skills           : " << skills.size()           << std::endl;
        std::cerr << "Certificates     : " << certificates.size()     << std::endl;
        std::cerr << "Achievements     : " << achievements.size()     << std::endl;
        std::cerr << "Languages        : " << languages.size()        << std::endl;
        std::cerr << "Extra-curricular : " << extraCurriculars.size() << std::endl;
        std::cerr << "Hobbies          : " << hobbies.size()          << std::endl;
        std::cerr << "References       : " << references.size()       << std::endl;
    }
};


// main - reads JSON from stdin, parses all fields, writes output JSON to stdout
int main() {
    try {
        // Read all input sent by Node.js via stdin pipe
        std::string inputJson, line;
        while (std::getline(std::cin, line)) {
            inputJson += line + "\n";
        }

        if (inputJson.empty()) {
            std::cerr << "Error: no input received on stdin" << std::endl;
            return 1;
        }

        // Step 1 - parse personal details
        User user;
        user.setName(    extractStr(inputJson, "name"));
        user.setEmail(   extractStr(inputJson, "email"));
        user.setPhone(   extractStr(inputJson, "phone"));
        user.setAddress( extractStr(inputJson, "address"));
        user.setLinkedin(extractStr(inputJson, "linkedin"));
        user.setGithub(  extractStr(inputJson, "github"));
        user.setJobTitle(extractStr(inputJson, "jobTitle"));
        user.setSummary( extractStr(inputJson, "summary"));

        std::string tmpl = extractStr(inputJson, "template");
        if (tmpl.empty()) tmpl = "classic";

        Resume resume;
        resume.setUser(user);
        resume.setTemplate(tmpl);
        resume.setDeclaration(extractStr(inputJson, "declaration"));

        // Step 2 - parse education entries
        for (const auto& obj : extractObjArray(inputJson, "education")) {
            Education ed(
                extractStr(obj, "degree"),
                extractStr(obj, "institution"),
                extractStr(obj, "year"),
                extractStr(obj, "grade")
            );
            resume.addEducation(ed);
        }

        // Step 3 - parse experience entries
        for (const auto& obj : extractObjArray(inputJson, "experience")) {
            Experience ex(
                extractStr(obj, "jobTitle"),
                extractStr(obj, "company"),
                extractStr(obj, "duration"),
                extractStr(obj, "description")
            );
            resume.addExperience(ex);
        }

        // Step 4 - parse project entries
        for (const auto& obj : extractObjArray(inputJson, "projects")) {
            Project p;
            p.setTitle(      extractStr(obj, "title"));
            p.setRole(       extractStr(obj, "role"));
            p.setDuration(   extractStr(obj, "duration"));
            p.setTech(       extractStr(obj, "tech"));
            p.setDescription(extractStr(obj, "description"));
            p.setLink(       extractStr(obj, "link"));
            resume.addProject(p);
        }

        // Step 5 - parse skills, certificates, achievements, languages,
        //          extra-curriculars, hobbies, references

        for (const auto& s : extractStrArray(inputJson, "skills"))
            resume.addSkill(s);

        for (const auto& obj : extractObjArray(inputJson, "certificates")) {
            Certificate c;
            c.setName(        extractStr(obj, "name"));
            c.setIssuer(      extractStr(obj, "issuer"));
            c.setDate(        extractStr(obj, "date"));
            c.setCredentialId(extractStr(obj, "credentialId"));
            resume.addCertificate(c);
        }

        for (const auto& obj : extractObjArray(inputJson, "achievements")) {
            Achievement a;
            a.setTitle(       extractStr(obj, "title"));
            a.setOrganisation(extractStr(obj, "organisation"));
            a.setYear(        extractStr(obj, "year"));
            a.setDescription( extractStr(obj, "description"));
            resume.addAchievement(a);
        }

        for (const auto& obj : extractObjArray(inputJson, "languages")) {
            Language l;
            l.setLanguage(   extractStr(obj, "language"));
            l.setProficiency(extractStr(obj, "proficiency"));
            resume.addLanguage(l);
        }

        for (const auto& obj : extractObjArray(inputJson, "extraCurricular")) {
            ExtraCurricular ec;
            ec.setActivity(    extractStr(obj, "activity"));
            ec.setOrganisation(extractStr(obj, "organisation"));
            ec.setDuration(    extractStr(obj, "duration"));
            ec.setDescription( extractStr(obj, "description"));
            resume.addExtraCurricular(ec);
        }

        for (const auto& h : extractStrArray(inputJson, "hobbies"))
            resume.addHobby(h);

        for (const auto& obj : extractObjArray(inputJson, "references")) {
            Reference r;
            r.setRefName(     extractStr(obj, "refName"));
            r.setDesignation( extractStr(obj, "designation"));
            r.setOrganisation(extractStr(obj, "organisation"));
            r.setEmail(       extractStr(obj, "email"));
            r.setPhone(       extractStr(obj, "phone"));
            resume.addReference(r);
        }

        // Save to file and send JSON output to stdout for Node.js to capture
        resume.saveToFile("resume_output.json");
        resume.printSummary();
        std::cout << resume.toJSON() << std::endl;

        return 0;

    } catch (const std::exception& ex) {
        std::cerr << "Error: " << ex.what() << std::endl;
        return 1;
    }
}