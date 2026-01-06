import React from 'react'
import mm from './mm.jpg'

export default function Page6(){
    return(
        <page>
            <div style={styles.page}>
            <h2 style={{fontSize:"40px", color:"white",}}>
                GradTwin -- Material Management system </h2>
             <p style={{fontSize:"20px", color:"wheat"}}>
               Django + React + PostgreSQL | May 2025 - Aug 2025 </p>

 <img  style={styles.img} src={mm} alt="project" />
                <nav style={styles.nav}>
                    <ul style={styles.ul}>
                        <li style={styles.li}>Created a secure multi-role platform for agents & delegates </li>
                    <br/><li style={styles.li}>Features include login, data export to Excel, and status-based filtering</li>
                        <br/> <li style={styles.li}>Built robust REST APIs with authentication for seamless integration.</li>
                       <br/>  <li style={styles.li}>Implemented live backend deployment for real-time functionality</li>                    
                       </ul>
                </nav>
             </div>
            </page>
    )
}

const styles={
    page:{
        backgroundColor:"#0F172A",
        padding:"0px 70px",
        height:"580px",
        width:"1210px",
        paddingTop:"60px",
    },
    nav:{
        color:"white",
        fontSize:"20px",
         paddingTop:"10px",
    },
    ul:{
    padding:"0px 500px",
    width:"100%",
    },
    img:{
        paddingTop:"50px",
        float:"left",
        width:"450px",
        height:"350px",
    }

} 