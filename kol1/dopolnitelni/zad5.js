function calculateTotalFee() {
    const additionalTotal = this.additionalFees.reduce((sum, fee) => sum + fee, 0);
    return this.baseFee + additionalTotal;
}

function getPartnerStatus() {
    const servicesCount = this.additionalFees.length;
    const additionalTotal = this.additionalFees.reduce((sum, fee) => sum + fee, 0);

    if (this.isLongTerm) {
        if (servicesCount >= 5) {
            return "gold partner";
        } else if (servicesCount >= 3) {
            return "silver partner";
        } else {
            return "bronze partner";
        }
    } else {
        if (servicesCount >= 5) {
            if (additionalTotal >= 500) {
                return "gold partner";
            } else {
                return "silver partner";
            }
        } else {
            return "bronze partner";
        }
    }
}

class Partner {
    constructor(name, fieldOfWork, startDate, baseFee) {
        this.name = name;
        this.fieldOfWork = fieldOfWork;
        this.startDate = new Date(startDate);
        this.baseFee = baseFee;
    }

    toString() {
        return `Partner ${this.name} has ${this.baseFee} base subscription.`;
    }
}

class PremiumPartner extends Partner {
    constructor(name, fieldOfWork, startDate, baseFee, additionalFees = []) {
        super(name, fieldOfWork, startDate, baseFee);
        this.additionalFees = additionalFees;
        this.isLongTerm = false;
        this.calculateTotalFee = calculateTotalFee.bind(this);
        this.getPartnerStatus = getPartnerStatus.bind(this);
    }

    Status() {
        const totalFee = this.calculateTotalFee();
        const status = this.getPartnerStatus();
        console.log(`Premium Partner ${this.name} is a ${status} and is currently paying a total of ${totalFee} yearly fee.`);
    }

    toString() {
        const termStatus = this.isLongTerm ? "is" : "is not";
        return `Premium Partner ${this.name} has ${this.baseFee} base subscription and ${termStatus} a long-term partner.`;
    }
}

class ProjectPartners {
    constructor() {
        this.partners = [];
    }

    addPartner(partner) {
        this.partners.push(partner);
    }

    updatePartners() {
        const today = new Date(2025, 10, 18);
        const oneYearInMilliseconds = 365 * 24 * 60 * 60 * 1000;

        this.partners.forEach(partner => {
            if (partner instanceof PremiumPartner) {
                const ageInMilliseconds = today.getTime() - partner.startDate.getTime();

                if (ageInMilliseconds >= oneYearInMilliseconds) {
                    partner.isLongTerm = true;

                    const currentStatus = partner.getPartnerStatus();

                    if (currentStatus === "gold partner") {
                        partner.baseFee *= 0.80;
                    }
                }

                partner.Status();
            }
        });
    }

    premiumPercentage(fieldOfWork) {
        const partnersInField = this.partners.filter(p => p.fieldOfWork === fieldOfWork);

        if (partnersInField.length === 0) {
            return 0;
        }

        const premiumPartnersInField = partnersInField.filter(p => p instanceof PremiumPartner);

        const percentage = (premiumPartnersInField.length / partnersInField.length) * 100;
        const formattedPercentage = percentage.toFixed(2);

        console.log(`${formattedPercentage}% of the partners that are in the ${fieldOfWork} field are premium partners.`);
        return percentage;
    }

    print() {
        const premiumPartners = this.partners.filter(p => p instanceof PremiumPartner);
        premiumPartners.forEach(p => console.log(p.toString()));

        const ordinaryPartners = this.partners.filter(p => !(p instanceof PremiumPartner));
        ordinaryPartners.forEach(p => console.log(p.toString()));
    }
}