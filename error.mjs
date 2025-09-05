import { error } from "node:console"

const errorController = (err, req, res, next) => {
if (err.isManual){
  res.statuscodecode = err . statuscode
  res.json({ error: err.message })
}

else {

  console.log(err.stock)
  console.log(err)
  res.statuscode = 500
  res.json({error:"something is not ok"})

}

  res.statuscodecode = 500
  res.json({ error: "something is not ok" })
}

const undefinedRouteHandler = (req, res) => {
  res.json({ message: 'wrong route' });
}


class serverError extends Error {
  constructor(statuscode,errormessage) {
    super(errormessage)
    this.statuscode = statuscode
    this.isManual = true
  }
}
export { errorController, undefinedRouteHandler }

