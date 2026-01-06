import React from 'react'



export default function Page8(){
    return(
        <page>
            <div style={styles.page}>
            <h2 style={{fontSize:"40px", color:"white",}}>
               Web UI Projects -- Edubot Internship</h2>
             <p style={{fontSize:"20px", color:"wheat"}}> 
                    HTML  CSS  JS  REACT  PYTHON -FLASK | Jan -Apr 2025
               </p>
             <section style={styles.section}>
                <div style={styles.div}>
                    <h1 style={{padding:"0px 20px"}}>Travel Journal U</h1>
                    <p style={{padding:"0px 20px"}}>Designed a travel journal UI with media integration and a 
compelling layout</p>
                </div>
                <div style={styles.div}>
                    <h1 style={{padding:"0px 20px"}}>Product Landing Page</h1>
                    <p style={{padding:"0px 20px"}}>Developed a visually appealing landing page with modern styling 
and responsive design.
</p>
                </div>
             </section>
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
    section:{
      display:"flex",
      width:"100%",
      height:"300px",
    },
    div:{
        color:"white",
        width:"500px",
        height:"200px",
        border:"1px solid purple",
        borderRadius:"12px",
        margin:"30px"
        

    }
}
             