class ApiError extends Error{
constructer(

StatusCode,
message= "Somethinf Went  wrong",
errors= [],
stack = ""


){

    super(message)
    this.StatusCode = StatusCode

    this.data= null
    this.message = message 
    this.success= false;
    this.errors= errors
}

}

if (stack){

this.stack= stack
}else{
    Error.captureStackTrace(this,this.constructer)
}