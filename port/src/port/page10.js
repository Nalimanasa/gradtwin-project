import React from 'react'

export default function Page10(){
    return(
        <page>
            <div style={styles.div}>
            <h1>Declaration</h1>
            <p>All information provided is accurate and true to the best of my knowledge</p><br/><br/>
            <footer style={{paddingTop:"100px",color:"greenyellow"}}>
                <center>
                Thank you for reviewing my portfolio. I am eager to contribute my skills and passion for technology to innovative projects
                </center>
            </footer>
        </div></page>
    )
}

const styles={
    div:{
        backgroundColor:"#0F172A",
        color:"white",
        height:"500px",
        width:"100%",
         padding:"0px 70px",
         paddingTop:"120px",

    }
}