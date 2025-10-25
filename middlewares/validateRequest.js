export const validateRequest = (schema) => (req, res, next) => {
    req.body = JSON.parse(JSON.stringify(req.body));
    console.log(req.body)
    const result = schema.safeParse(req.body)
    if(!result.success){
        return res.status(400).json({
            success: false,
            errors: result.error.issues
        })
    }
    next()
}