import React from 'react'
import obj from './ob.jpg'

export default function Page2(){
    return(
        <section style={styles.section}>
        <div style={styles.div}>
            <h1>OBJECTIVE :DRIVING INNOVATION AND TECHNOLOGY</h1>
            <p>A self-driven Bachelor of Computer Applications (BCA) graduate with a solid 
foundation in computer science principles and practical programming skills. 
Possesses a keen interest in leveraging technology to solve complex problems and 
drive innovation.<br/><br/>
Strong foundations in Python, Django, React, and database systems. Experienced in 
building full-stack projects, REST APIs, and workflow automation systems. A fast 
learner who solves problems independently and delivers working products without 
handholding</p>
        </div>
        <figure style={styles.figure}>
           <img  style={styles.img}src={obj} alt="objective" />
        </figure>
        </section>
    )
}

const styles={
section:{
   display:"flex",
   width:"100%",
   height:"500px",
   margin:"5px",
},    
div:{
    padding:"0px 100px",
    backgroundColor: "#0F172A",   /* Slate / dark blue */
    color:" #E5E7EB",
    alignItems:"center",
    width:"650px",
    height:"500px",
    padding:"0px 100px",
    float:"left",
},
figure:{
    padding:"0px",
    margin:"0px",
},
img:{
    height:"500px",
    width:"500px"
}
}
