// controllers/userController.js
// 📌 ESM 버전 User CRUD

import prisma from "../prismaClient.js";

// CREATE
export async function createUser(req, res, next) {
  try {
    const { name, phoneNumber, image } = req.body;

    if (!name || !phoneNumber) {
      return res.status(400).json({ message: "name과 phoneNumber는 필수 값입니다." });
    }

    const phone = Number(phoneNumber);
    if (Number.isNaN(phone)) {
      return res.status(400).json({ message: "phoneNumber는 숫자여야 합니다." });
    }

    const newUser = await prisma.user.create({
      data: {
        name,
        phoneNumber: phone,
        image: image || null,
      },
    });

    res.status(201).json(newUser);
  } catch (err) {
    next(err);
  }
}

// READ ALL
export async function getUsers(req, res, next) {
  try {
    const users = await prisma.user.findMany({ orderBy: { id: "asc" } });
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
}

// READ ONE
export async function getUserById(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "id는 숫자여야 합니다." });
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      return res.status(404).json({ message: "유저를 찾을 수 없습니다." });
    }

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}

// UPDATE
export async function updateUser(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "id는 숫자여야 합니다." });
    }

    const { name, phoneNumber, image } = req.body;
    const dataToUpdate = {};

    if (name !== undefined) dataToUpdate.name = name;
    if (phoneNumber !== undefined) {
      const phone = Number(phoneNumber);
      if (Number.isNaN(phone)) {
        return res.status(400).json({ message: "phoneNumber는 숫자여야 합니다." });
      }
      dataToUpdate.phoneNumber = phone;
    }
    if (image !== undefined) dataToUpdate.image = image;

    const updated = await prisma.user.update({
      where: { id },
      data: dataToUpdate,
    });

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
}

// DELETE
export async function deleteUser(req, res, next) {
  try {
    const id = Number(req.params.id);

    await prisma.user.delete({ where: { id } });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
