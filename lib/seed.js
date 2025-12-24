import {prisma} from "@/lib/db"

async function main() {
    await prisma.post.createMany({
        data:[
            {title:"Hello Prisma"},
            {title:"Prisma + next.js is easy"},
            {title:"Postgress for quick demos"},
        ]
    })

    console.log(`[seed] data seeded successfully✅`)
}
main()