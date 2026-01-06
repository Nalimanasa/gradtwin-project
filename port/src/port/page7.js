import React from 'react'

export default function Page7(){
    return(
        <page>
            <div style={styles.page}>
            <h2 style={{fontSize:"40px", color:"white",}}>
               Web UI Projects -- CodSoft Internship</h2>
             <p style={{fontSize:"20px", color:"wheat"}}>
               HTML, CSS, JS | Nov-Dec 2024 |codsoft</p>
             <section style={styles.section}>
                <div style={styles.div}>
                    <h1 style={{padding:"0px 20px"}}>Portfolio webpage</h1>
                    <p style={{padding:"0px 20px"}}>Created a fully responsive personal portfolio to showcase projects 
and skills</p>
                </div>
                <div style={styles.div}>
                    <h1 style={{padding:"0px 20px"}}>Interactive Calculator</h1>
                    <p style={{padding:"0px 20px"}}>Developed a calculator with great structuring, styling, and a user
friendly interface</p>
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
        width:"100%",
        paddingTop:"60px",
    },
    section:{
      display:"flex",
      width:"100%",
      height:"300px",
    },
    div:{
        backgroundImage:`port.jpg`,
        color:"white",
        width:"500px",
        height:"200px",
        border:"1px solid purple",
        borderRadius:"12px",
        margin:"30px"
        

    }
}