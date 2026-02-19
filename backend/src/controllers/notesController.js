export function getAllNotes(req,res){
    res.status(200).send("Notes fetched")
}

export function postNote(req,res){
    res.status(200).send("Succesfully posted")
}

export function updateNote(req,res){
    res.status(200).send("Updated !!!")
}

export function deleteNote(req,res){
    res.status(200).send("Deleted note")
}