const express = require("express");
const router = express.Router();

const {
createEmployee,
getAllEmployees,
getEmployeeById,
updateEmployee,
deleteEmployee,
searchEmployee
} = require("../controllers/employeeController");


router.post("/", createEmployee);

router.get("/", getAllEmployees);

router.get("/search", searchEmployee);

router.get("/:id", getEmployeeById);

router.put("/:id", updateEmployee);

router.delete("/:id", deleteEmployee);


module.exports = router;
