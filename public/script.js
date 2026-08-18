const API_BASE_URL = "https://crud-project-q9kw.onrender.com";

// DOM Elements
const userForm = document.getElementById("userForm");
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const passwordInput = document.getElementById("password");
const passwordGroup = document.getElementById("passwordGroup");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const userTableBody = document.getElementById("userTableBody");
const userCountBadge = document.getElementById("userCount");

// 1. Fetch & Display All Users (READ)
async function fetchUsers() {
    try {
        const response = await fetch(`${API_BASE_URL}/getusers`);
        const data = await response.json();

        if (data.success) {
            renderTable(data.user);
        } else {
            console.error("Failed to fetch users:", data.message);
        }
    } catch (error) {   
        console.error("Error fetching users:", error);
    }
}

// Render Table Data
function renderTable(users) {
    userTableBody.innerHTML = "";
    userCountBadge.textContent = `${users.length} Users`;

    if (users.length === 0) {
        userTableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; color: #6b7280;">No users found</td>
            </tr>
        `;
        return;
    }

    users.forEach((user) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.age}</td>
            <td><span class="role-badge">${user.role || "user"}</span></td>
            <td class="actions">
                <button class="btn-action edit-btn" onclick="prepareEdit('${user._id}', '${user.name}', '${user.email}', ${user.age})">Edit</button>
                <button class="btn-action delete-btn" onclick="deleteUser('${user._id}')">Delete</button>
            </td>
        `;

        userTableBody.appendChild(tr);
    });
}

// 2. Add or Update User (CREATE / UPDATE)
userForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userId = userIdInput.value;
    const isEditMode = Boolean(userId);

    const userData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        age: Number(ageInput.value),
    };

    if (!isEditMode) {
        userData.password = passwordInput.value;
    }

    const endpoint = isEditMode
        ? `${API_BASE_URL}/updateuser/${userId}`
        : `${API_BASE_URL}/createuser`;

    const method = isEditMode ? "PATCH" : "POST";

    try {
        const response = await fetch(endpoint, {
            method: method,
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();

        if (response.ok && data.success) {
            alert(data.message || (isEditMode ? "User updated!" : "User created!"));
            resetForm();
            fetchUsers();
        } else {
            alert(data.message || "Operation failed!");
        }
    } catch (error) {
        console.error("Error submitting form:", error);
        alert("Server network error!");
    }
});

// 3. Delete User (DELETE)
async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
        const response = await fetch(`${API_BASE_URL}/deleteuser/${id}`, {
            method: "DELETE",
        });

        const data = await response.json();

        if (response.ok && data.success) {
            alert("User deleted successfully!");
            fetchUsers();
        } else {
            alert(data.message || "Failed to delete user!");
        }
    } catch (error) {
        console.error("Error deleting user:", error);
    }
}

// Fill Form for Editing
function prepareEdit(id, name, email, age) {
    userIdInput.value = id;
    nameInput.value = name;
    emailInput.value = email;
    ageInput.value = age;

    // Password hidden during edit
    passwordGroup.classList.add("hidden");
    passwordInput.removeAttribute("required");

    submitBtn.textContent = "Update User";
    cancelBtn.classList.remove("hidden");
}

// Reset Form State
function resetForm() {
    userForm.reset();
    userIdInput.value = "";
    
    passwordGroup.classList.remove("hidden");
    passwordInput.setAttribute("required", "true");

    submitBtn.textContent = "Add User";
    cancelBtn.classList.add("hidden");
}

cancelBtn.addEventListener("click", resetForm);

// Initial Load
document.addEventListener("DOMContentLoaded", fetchUsers);  