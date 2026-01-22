import passport from "passport"

// export const googleAuth=async()=>{
//      passport.authenticate("google", {scope:['profile', 'email']})
// } 

export const callBackk=async(req, res)=>{ 
        res.redirect('/https:localhost:5173')  
}

export const logOut=async(req, res)=>{
     req.logOut((err)=>{
         if(err){
            res.status(500).json({message:err.message})
         }
         res.redirect("http://locahost:5173/logout")
     })
}

export const getUser=async(req, res)=>{
    res.json(req.user || null)
}