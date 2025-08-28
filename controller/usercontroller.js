
export function hello(req,res) {
    try{

        res.send('Hello world')
    }
    catch(err){
console.log(err);

    }
}