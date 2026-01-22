import { prisma } from "./lib/prisma.js";
async function main() {
    const company = await prisma.company.create({
        data: {
            name: "Company 1",
            employees: {
                create: {
                    name: "Employee 1",
                    email: "employee1@company1.com",
                },
            },
        },
    });
    console.log(company);
}
// const allCompanies = await prisma.company.findMany();
// console.log(allCompanies);
main();
//# sourceMappingURL=index.js.map