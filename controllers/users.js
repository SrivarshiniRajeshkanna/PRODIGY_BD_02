import { v4 as uuidv4 } from 'uuid';
import User from '../models/userModel.js';

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createUser = async (req, res) => {
  const { name, email, age } = req.body;
  console.log("Received data:", req.body); 

  if (!name || !email || !age) {
    return res.status(400).json({ error: 'All fields (name, email, age) are required.' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format.' });
  }

  try {
    const newUser = new User({ name, email, age });
    const savedUser = await newUser.save();
    res.status(201).json({ message: `User ${name} added successfully`, user: savedUser });
  } catch (err) {
    console.error("❌ Error creating user:", err); 
    res.status(500).json({ error: err.message });
  }
};

export const getUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ error: 'User not found.' });

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Invalid ID format or user not found.' });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: 'User not found.' });

    res.status(200).json({ message: `User with ID ${id} deleted successfully.` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  if (email && !isValidEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format.' });
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, age },
      { new: true, runValidators: true }
    );

    if (!updatedUser) return res.status(404).json({ error: 'User not found.' });

    res.status(200).json({ message: 'User updated successfully.', user: updatedUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
