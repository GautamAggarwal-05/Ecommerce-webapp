"use server";
import fs from "fs/promises";
import path from "path";

const storeFile = path.resolve(process.cwd(), "src/store.json");

export async function setformData(prevState, formData) {
    let store = [];
    try {
        const file = await fs.readFile(storeFile, "utf-8");
        store = JSON.parse(file);
    } catch (e) {
        store = [];
    }

    const data = {
        id: store.length + 1,
        title: formData.get("title"),
        description: formData.get("description"),
        price: formData.get("price"),
        category: formData.get("category"),
        image: formData.get("imageUrl")
    };
    store.push(data);
    await fs.writeFile(storeFile, JSON.stringify(store, null, 2));
    console.log("Product added successfully!");
    console.log(data);
    return { success: true, message: "Product added successfully!" };
}

export async function getformData() {
    try {
        const file = await fs.readFile(storeFile, "utf-8");
        console.log("File data:", file);
        return JSON.parse(file);
    } catch (e) {
        return [];
    }
}

