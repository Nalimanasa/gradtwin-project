// import React from 'react '

export default function Page9(){
    return(
        <page>
           <div style={styles.page}>
            <h1 style={{fontSize:"40px", color:"white",}}>
              Intership Experience </h1>
           
           <section style={styles.section}>
            <div style={styles.div}>
                <p>01</p><hr/>
                <h2 style={{color:"aqua"}}>Python full stack Intern</h2>
                <h3>Gradtwin Pvt Ltd |May 2025 - Aug 2025</h3>
                <p>Developed backend logic, REST APIs using Django, 
and built real-time resource processing and 
optimization modules. Worked on prediction 
models and database workflows</p>
            </div>

            <div style={styles.div1}>
                <p>02</p><hr/>
                <h2 style={{color:"aqua"}}>Web Development With Python & React Intern</h2>
                <h3>Edubot Technologies Pvt.Ltd | Feb 2025 - May 2025 </h3>
                <p>Developed basic web applications using React and Python.Worked on frontend components and backend logic.Completed assessments and practical assignments</p>
            </div>

            <div style={styles.div}>
                <p>03</p><hr/>
                <h2 style={{color:"aqua"}}>Web Development Intern</h2>
                <h3 style={{padding:"15px"}}>Codsoft | Nov 2024 - Dec 2024</h3>
                <p>Designed responsive front-end layouts with HTML & CSS. Focused on UI 
structuring, visual clarity, and user experience</p>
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
    },
    div:{
        width:"400px",
        height:"300px",
        padding:"0px 10px",
        color:"white",
        // border:"1px solid purple",
        margin:"0px 20px",
    },
    div1:{
        width:"500px",
        height:"300px",
        padding:"0px 10px",
        color:"white",
        fontSize:"15px",
        margin:"0px 20px",
    }
}