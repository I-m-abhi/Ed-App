const authToken = (user, res, statusCode)=> {
  const token = user.generateToken();

  res.status(statusCode).json({
    success: true,
    user,
    token,
    message: 'Registration Successfull'
  })
}

export default authToken;