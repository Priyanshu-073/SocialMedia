import { Inngest } from "inngest";
import { User } from "../models/User.js";
import { profile } from "console";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "new-verse" });
User
// Innegest function save to user data from clerk database
const syncUserCreation = inngest.createFunction(
    { id: 'sync-user-from-clerk' },
    { event: 'clerk/user.created' },
    async ({ event }) => {
        const { id, first_name, last_name, email_addresses, image_url } = event.data
        let username = email_addresses[0].email_address.split('@')[0]
        // Check availibilty
        const user = await User.findOne({ username })

        if (user) {
            username = username + Math.floor(Math.random() * 10000)

        }
        const userData = {
            _id: id,
            email: email_addresses[0].email_address,
            full_name: first_name + " " + last_name,
            profile_picture: image_url,
            username
        }

    }
)
// Inngest function to update
const syncUserUpdation = inngest.createFunction(
    { id: 'update-user-from-clerk' },
    { event: 'clerk/user.updated' },
    async ({ event }) => {
        const { id, first_name, last_name, email_addresses, image_url } = event.data

        const updatedUserData = {
            email: email_addresses[0].email_address,
            full_name: first_name + " " + last_name,
            profile_picture: image_url
        }
        await User.findByIdAndUpdate(id, updatedUserData)
    }
)
// Delete Function
const syncUserDeletion = inngest.createFunction(
    { id: 'delete-user-from-clerk' },
    { event: 'clerk/user.delete' },
    async ({ event }) => {
        const { id } = event.data
        await User.findByIdAndDelete();

    }
)


// Create an empty array where we'll export future Inngest functions
export const functions = [syncUserCreation, syncUserUpdation, syncUserDeletion];