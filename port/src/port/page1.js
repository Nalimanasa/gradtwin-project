import manasa  from './manasaphoto.jpg'
import Page2 from './page2'
import Page3 from './page3'
import Page4 from './page4.jsx'
import Page5 from './page5'
import Page6 from './page6'
import Page7 from './page7'
import Page8 from './page8'
import Page9 from './page9'
import Page10 from './page10'
import React from 'react';

export default function Page1() {
    return(
        <main>
        <section style={styles.section}>
        <div className="page1" style={styles.page1}>
            <h1 style={styles.h1}>N.MANASA</h1> 
            <h3>Full-Stack Developer (React | Django | MySQL) | Building scalable web apps | Open to Internships & Entry-Level Roles”</h3>
            <h4>BCA Graduate</h4>
            <i class="fa fa-envelope">  nalimanasa2004@gmail.com</i><br/>

            <button  style={styles.button} onClick={() => window.open('https://www.linkedin.com/in/manasa-nali-011766298', '_blank')}>
  LINKEDIN
</button>
            <button  style={styles.button} onClick={() =>window.open("https://github.com/Nalimanasa/","_blank")}>GITHUB</button>   
        </div>
        <figure style={styles.figure}>
                <img src={manasa} alt='manasa'/>
            </figure>
        </section>
        <Page2 />
        <Page3 />
        <Page4 /><br/>
        <Page5 /><br/>
        <Page6/><br/>
        <Page7 /><br/>
        <Page8 /><br/>
        <Page9 /><br/>
        <Page10 /> 

        </main>
    )
}



const styles={
section:{
   display:"flex",
   width:"100%",
   height:"100%",
},    
page1:{
    padding:"0px 100px",
    backgroundColor: "#0F172A",   /* Slate / dark blue */
    color:" #E5E7EB",
    alignItems:"center",
    width:"750px",
    height:"100vh",
    padding:"0px 100px",
    float:"left",
},
figure:{
    padding:"0px",
    margin:"0px",
},
h1:{
    paddingTop:"200px",
},
button:{
    padding:"8px",
    margin:"8px",
}
}
