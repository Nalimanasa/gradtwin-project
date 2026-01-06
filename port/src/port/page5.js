import React from 'react'
import project from './project.png'

export default function Page5(){
    return(
        <page>
            <div style={styles.page}>
            <h2 style={{fontSize:"40px", color:"white",}}>
                Smart Aluminum Extraction & Resource Optimization System</h2>
             <p style={{fontSize:"20px", color:"wheat"}}>
                Python, Django, React, MySQL | May 2025 - Aug 2025</p>

 <img  style={styles.img} src={project} alt="project" />
                <nav style={styles.nav}>
                    <ul>
                        <li>Built a full-stack system to automate aluminum extraction workflows using the Bayer Process </li>
                       <br/> <li>Implemented role-based access (Admin / Agents / Scrap Team).</li>
                        <br/> <li>Developed aluminum yield prediction module for raw material analysis</li>
                       <br/>  <li>Automated material routing, approvals & by-product management (red mud, manganese)</li>
                        <br/> <li>Improved efficiency & reduced waste via data-driven processing</li>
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
    img:{
        float:"right",
        width:"450px",
        height:"350px",
    }

} 