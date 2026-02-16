import { TECH_CATEGORIES } from "../constants";

export const getPersona = (level: number, techStack: string[]) => {
    let title = "Coding Novice";
    let stackName = "";

    // 1. Determine Stack Name (Combinations)
    const has = (tech: string) => techStack.includes(tech);
    
    if (has("React") && has("Node.js") && (has("JavaScript") || has("TypeScript"))) {
        stackName = "Full Stack Dev"; // MERN-ish
    } else if (has("Python") && (has("SQL") || has("R"))) {
        stackName = "Data Scientist";
    } else if (has("Swift") || has("Kotlin") || has("Dart")) {
        stackName = "Mobile Developer";
    } else if (has("C") || has("C++") || has("Rust")) {
        stackName = "Systems Engineer";
    } else {
        // Fallback checks based on ratios
        let feCount = 0;
        let beCount = 0;
        
        techStack.forEach(t => {
            if (TECH_CATEGORIES.frontend.includes(t)) feCount++;
            if (TECH_CATEGORIES.backend.includes(t)) beCount++;
        });

        if (feCount > 0 && beCount > 0) stackName = "Full Stack Developer";
        else if (feCount > beCount) stackName = "Frontend Developer";
        else if (beCount > feCount) stackName = "Backend Developer";
        else stackName = "Programmer";
    }

    // 2. Determine Seniority Title based on Level
    if (level <= 2) {
        title = `Aspiring ${stackName}`;
    } else if (level <= 5) {
        title = `Junior ${stackName}`;
    } else if (level <= 10) {
        title = `Mid-Level ${stackName}`;
    } else if (level <= 20) {
        title = `Senior ${stackName}`;
    } else {
        title = `Principal ${stackName}`;
    }

    // Easter eggs
    if (techStack.length === 0) title = "Explorer";
    if (techStack.includes("Assembly")) title = "Hardware Whisperer";

    return { title, stackBadge: stackName };
};
