"use server";
import fs from "fs/promises";
import { revalidatePath } from "next/cache";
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
        id: store.length + 1 + 1000,
        title: formData.get("title"),
        description: formData.get("description"),
        price: formData.get("price"),
        category: formData.get("category"),
        image: formData.get("image"),
        rating: { rate: 0, count: 0},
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

export async function removeformData(formData) {
    const id = Number(formData.get("id"));
    console.log("inside action.js", id);
    try {
        const file = await fs.readFile(storeFile, "utf-8");
        let store = JSON.parse(file);
        store = store.filter((item) => item.id !== id);
        await fs.writeFile(storeFile, JSON.stringify(store, null, 2));
        console.log(`Product with id ${id} removed successfully!`);
        revalidatePath('/admin/products');
        return { success: true, message: `Product with id ${id} removed successfully!` };
    } catch (e) {
        return { success: false, message: "Error removing product." };
    }
}

