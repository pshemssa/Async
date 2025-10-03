// console.log("Hello, World!");

async function fetchAuthors() {
  
  try{
    const BlogData = await fetch("https://jsonplaceholder.typicode.com/posts?_embed=comments&_expand=user")
    const Blogs = await BlogData.json()
     console.log(Blogs)
     if (Blogs){
        
        if(Blogs.user.id === Blogs.userId){
            console.log(`comments for ${Blogs.user.id} are: ${Blogs.comments}`)
        }
        }
        else 
     if(!Blogs){
       throw new error(`blogs not found ${Blogs.status}`)
     }
    }
  catch(error){
    console.log("error returning blogs", error)
  }
}


async function fetchOnly(){
    const authors =  await fetchAuthors()
    // if (authors){
        
    //     if(blog.user.id === blog.userId){
    //         console.log(`comments for ${blog.user.id} are: ${blog.comments}`)
    //     }
    //     }

    //  authors.forEach(blog => {
    //     console.log(`Author id: ${blog.user.id}`)
    //     console.log(`Author name: ${blog.user.name}`)
    
    // }
        // );
      }
  


fetchOnly();

