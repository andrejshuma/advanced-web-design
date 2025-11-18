/**
 * Helper function to generate the member ID (First letter of first name + first two letters of last name, uppercased)
 * Example: "John Doe" -> "JDO"
 */


class Member {
    // Note: 'id' is no longer a constructor argument as it's calculated internally.
    constructor(fullname, membershipType, startDate, attendance) {
        this.fullname = fullname;
        this.membershipType = membershipType;
        this.startDate = startDate;
        this.expiryDate = this.calculateExpiry(startDate,membershipType)
        this.attendance = attendance;
        this.isActive = true;
        this.id = this.generateMemberId(fullname);
    }
    calculateExpiry(startDateStr, type) {
        let date = new Date(startDateStr);
        if (type === 'monthly') {
            date.setMonth(date.getMonth() + 1);
        } else if (type === 'yearly') {
            date.setFullYear(date.getFullYear() + 1);
        }
        return date;
    }
    generateMemberId(fullName) {
        if (!fullName) return "";
        const parts = fullName.trim().split(/\s+/);
        if (parts.length < 2) {
            return fullName.substring(0, 3).toUpperCase();
        }

        const firstNameInitial = parts[0].charAt(0);
        const lastNameTwoLetters = parts[parts.length - 1].substring(0, 2);

        return (firstNameInitial + lastNameTwoLetters).toUpperCase();
    }
    renewMembership() {
        if (this.membershipType === "monthly") {
            let newExpiryDate = new Date(this.expiryDate);
            newExpiryDate.setMonth(newExpiryDate.getMonth() + 1);
            this.expiryDate = newExpiryDate;
        }
        else if (this.membershipType === "yearly") {
            let newExpiryDate = new Date(this.expiryDate);
            newExpiryDate.setFullYear(newExpiryDate.getFullYear() + 1);
            this.expiryDate = newExpiryDate;
        }
    }

    attendSession(hours) {
        this.attendance += hours;
    }

    // FIX: Updated to include expiry date and match the specific output text format.
    toString() {
        const formattedExpiry = new Date(this.expiryDate).toDateString();
        const statusText = this.isActive
            ? `an active member until ${formattedExpiry}`
            : `an inactive member (expired since ${formattedExpiry})`;

        return `Member ${this.id} ("${this.fullname}") has a ${this.membershipType} membership and has attended ${this.attendance} sessions. They are currently ${statusText}.`;
    }
}

// -----------------------------------------------------------------------------

class PremiumMember extends Member {
    constructor(fullname, membershipType, startDate, attendance, hasTrainer, wellnessPoints = 0) {
        super(fullname, membershipType, startDate, attendance);
        this.hasTrainer = hasTrainer;
        this.wellnessPoints = wellnessPoints;
    }

    calculateWellnessPoints() {
        let basePoints = this.attendance * (this.hasTrainer ? 12 : 8);

        // Apply 20% bonus if yearly
        if (this.membershipType === "yearly") {
            basePoints *= 1.2;
        }

        // Update the instance property (rounding to nearest integer)
        this.wellnessPoints = Math.round(basePoints);
    }

    getPremiumTier() {
        if (this.wellnessPoints >= 2000) {
            return "God Tier Member";
        }
        else if (this.wellnessPoints >= 1200) {
            return "Top Tier Member";
        }
        else if (this.wellnessPoints >= 700) {
            return "Distinguished Member";
        }
        else {
            return "Advanced Member";
        }
    }

    // FIX: Used super.toString(), removed "Member " prefix, and adjusted trainer description.
    toString() {
        // Get base string and remove the starting "Member " prefix
        const baseString = super.toString().substring("Member ".length);
        const trainerStatus = this.hasTrainer ? "has a personal trainer" : "trains independently";

        return `Premium Member ${baseString} This member ${trainerStatus}, has earned ${this.wellnessPoints} wellness points and is ranked as ${this.getPremiumTier()}.`;
    }
}

// -----------------------------------------------------------------------------

class Gym {
    constructor() {
        this.members = [];
    }

    addMember(member) {
        this.members.push(member);
    }

    updateMembershipStatuses() {
        const currentDate = new Date();
        // Set time to midnight for fair comparison against expiry dates
        currentDate.setHours(0, 0, 0, 0);

        this.members.forEach(member => {
            const expiry = new Date(member.expiryDate);
            expiry.setHours(23, 59, 59, 999); // Expiry is typically end of the day

            // A membership is active if the current date is not past the expiry date
            if (currentDate <= expiry) {
                member.isActive = true;
            } else {
                member.isActive = false;
            }
        });
    }

    averageWellnessOfActive() {
        let activePremiumMembers = this.members.filter(member =>
            member.isActive && member instanceof PremiumMember
        );

        let filteredPoints = activePremiumMembers.map(member => member.wellnessPoints);

        return filteredPoints.length > 0
            ? filteredPoints.reduce((a, b) => a + b, 0) / filteredPoints.length
            : 0;
    }

    // FIX: Added console.log() to actually print the results, and added headers.
    printMembers() {
        console.log("Premium Members:");
        this.members.filter(member => member instanceof PremiumMember)
            .sort((a, b) => b.wellnessPoints - a.wellnessPoints)
            .forEach(member => console.log(member.toString()));

        console.log("\nRegular Members:");
        this.members.filter(member => !(member instanceof PremiumMember))
            .sort((a, b) => a.attendance - b.attendance)
            .forEach(member => console.log(member.toString()));
    }
}

// -----------------------------------------------------------------------------