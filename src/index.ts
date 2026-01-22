import { prisma } from "./lib/prisma";
async function main() {
    const company = await prisma.company.create({
        data: {
            name: "Company 3",
            employees: {
                create: {
                    name: "Employee 1",
                    email: "employee2@company3.com",
                },
            },
        },
    });
    console.log(company);
}
const allCompanies = await prisma.company.findMany();
console.log(allCompanies);
// main();