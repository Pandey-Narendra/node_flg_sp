
// Req --> req 
export const validate = (validateReq) => (req, res, next) => {
	console.log("reached validate Middleware");
	const validateResult = validateReq.safeParse(req.body);

	if (!validateResult.success) {
		return res.status(400).json({
			message: "Invalid Request Param",
			errors: validateResult.error.flatten()
		});
	}

	req.body = validateResult.data;
	next();
};