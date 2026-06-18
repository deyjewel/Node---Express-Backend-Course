# Week 2 Project: Secure Contact Manager API

## 📋 Objectives
Build a secure REST API for managing user contacts. The application will use MongoDB (via Mongoose) to persist users and contacts, and implement password hashing and JWT authentication to protect the data.

## 🎯 Requirements
1. **Model Schemas**:
   - **User Schema**:
     - `username`: String (required, unique).
     - `password`: String (required, hashed).
   - **Contact Schema**:
     - `name`: String (required).
     - `phone`: String (required).
     - `email`: String (optional).
     - `owner`: ObjectId reference pointing to the **User Model** (required).

2. **Endpoints**:
   - `POST /users/register`: Hash the user's password and save the record to MongoDB.
   - `POST /users/login`: Check the credentials and return a JWT.
   - `GET /contacts`: Retrieve **only** the contacts belonging to the logged-in user.
   - `POST /contacts`: Add a new contact for the logged-in user.
   - `PUT /contacts/:id`: Update a contact (verify the logged-in user owns this contact before updating).
   - `DELETE /contacts/:id`: Delete a contact (verify ownership).

3. **Protection**:
   - All `/contacts` endpoints must require a valid JWT passed in the Authorization header.
