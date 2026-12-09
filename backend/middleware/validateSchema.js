function validateSchema(req, res, next) {
    const{ name, email, department, age } = req.body;
    const studentAge=Number(age);
    if (typeof name !== 'string' || 
        typeof email !== 'string'||
        typeof department !== 'string' ||
        age === undefined ||
        age === ""
    ) {
        return res.json({ 
            "message": "Invalid input" 
        });
    }
    if(name.trim()==="" || 
        email.trim()==="" || 
        department.trim()===""||age<18 || age>50) {
            return res.json({
                "message": "Invalid input" 
            });
        }
        req.body.age=studentAge;
        next();
}
   

export default validateSchema;