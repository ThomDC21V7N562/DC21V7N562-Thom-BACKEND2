// Thay vì dùng exports.create = ...
// Ta định nghĩa các hàm và export chúng.

import ApiError from "../app/api-error";
import ContactService from "../app/services/contact.service";
import ContactService from "../app/services/contact.service";
import ContactService from "../app/services/contact.service";
import ContactService from "../app/services/contact.service";
import ContactService from "../app/services/contact.service";
import ContactService from "../app/services/contact.service";
import ContactService from "../app/services/contact.service";
import MongoDB from "../app/utils/mongodb.util";
const ContactService = require("../services/contact.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

const create = (req, res) => {
  res.send({ message: "create handler" });
};

const findAll = (req, res) => {
  res.send({ message: "findAll handler" });
};

const findOne = (req, res) => {
  res.send({ message: "findOne handler" });
};

const update = (req, res) => {
  res.send({ message: "update handler" });
};

const _delete = (req, res) => {
  res.send({ message: "delete handler" });
};

const deleteAll = (req, res) => {
  res.send({ message: "deleteAll handler" });
};

const findAllFavorite = (req, res) => {
  res.send({ message: "findAllFavorite handler" });
};
// Create and Save a new Contact
exports.create = async (req, res, next) =>{

  if (!req.body?.name){
    return next(new ApiError(400, "Name can not be empty"));
  }

  try{
    const ContactService = new ContactService(MongoDB.client);
    const document = await ContactService.create(req.body);
    return res.send(document);
  }catch (error){
    return next(
      new ApiError(500, "An error occurred while creating the contact")
    );
  }
}
//Retrieve all contacts of a user from the datebase
exports.findAll = async(req, res, next) => {
  let document =[];

  try{
    const ContactService = new ContactService(MongoDB.client);
    const { name} = req.query;
    if (name){
      document = await ContactService.findByName(name);
    }else{
      document = await ContactService.find({});
    }
  }catch(error){
    return next(
      new ApiError(500, "An error occured while retrieving contacts")
    );
  }
  return res.send(documents);
};
// Find a single contact with an id
exports.findOne = async(req, res, next) =>{
  try{
    const ContactService = new ContactService(MongoDB.client);
    const document = await ContactService.findById(req.params.id);
    if (!document){
      return next(new ApiError(404, "Contact not found"));
    }
    return res.send(document);
  } catch (error) {
      return next(
        new ApiError(
          500,
           'Error retrieving contact with id=${req.params.id}'
      )
    );
  }
};
//Update a contact by the id in the request
exports.update = async (req, res, next) => {
  if (Object.keys(req.body).length === 0) {
    return next(new ApiError(400, "Data to update can be empty"));
  }
  try {
    const ContactService = new ContactService(MongoDB.client);
    const document = await ContactService.update(req.params.id, req.body);
    if (!document){
      return next(new ApiError(404, "Contact not found"));
    }
    return res.send({message: "Contact was updated successfully"});
  }catch(error){
    return next(
      new ApiError(500, 'Error updating contact with id=${req.params.id}')
    );
  }
};
//Delete a contact with the specified id in the request
exports.delete = async (req, res, next) => {
  try {
    const ContactService = new ContactService(MongoDB.client);
    const document = await ContactService.delete(req.params.id);
    if (!document) {
      return next (new ApiError(404, "Contact not found"));
    }
    return res.send({message: "Contact  was deleted successfully"});
  }catch(error) {
    return next(
      new ApiError(
        500,
        'Cuold not delete contact with id =${req.params.id}'
      )
    );
  }
};
//Find all favorite contacts of a user
exports.findAllFavorite = async (_req, res, next) => {
  try {
    const ContactService = new ContactService(MongoDB.client);
    const document = await ContactService.findAllFavorite();
    return res.send(document);
  }catch (error) {
    return next(
      new ApiError(
        500,
        "An error occurred while retrieving favorite contacts"
      )
    );
  }
};

//Delete all contacts of a user from the database
exports.deleteAll = async (_req, res, next) => {
  try {
    const ContactService = new ContactService(MongoDB.client);
    const deleteCount = await ContactService.deleteAll();
    return res.send({
      message: '${deletedCount} contacts were deleted successfully ',
    });
  }catch(error) {
    return next(
      new ApiError(500, "An error occurred while removing all contacts")
    );
  }
};


// Export tất cả các hàm cùng một lúc
export default {
  create,
  findAll,
  findOne,
  update,
  delete: _delete, // Phải đổi tên 'delete' vì nó là từ khóa
  deleteAll,
  findAllFavorite,
};