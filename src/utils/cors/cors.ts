import { CorsOptions } from "cors";
import { WHILE_LIST } from "../../config/config.service";

const whitelist :string[]= WHILE_LIST;





export const corsOptions: CorsOptions = {

  origin:  (origin, callback) =>{
    //POSTMAN||CURL
    if (!origin) {
      return callback(null, true);
    }
    //ORIGIN IN REQUEST
    else if (whitelist.indexOf(origin) ) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
},
methods:["GET", "POST", "PUT", "PATCH","DELETE"]

}

