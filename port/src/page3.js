import React from 'react'

export default function Page3(){
    return(
        <main style={styles.main}>
            <h1 style={styles.h1}>Academic Journey </h1>
            <section style={styles.section}>
                <div1 style={styles.div1}>
                    <h2>2022-2025</h2>
                    <h3>Bachelor of computer application(BCA)</h3>
                    <p>Krishna chaitanya degree college</p>
                    <p>CGPA:9.0</p>
                </div1><br/><br/>
                <div2 style={styles.div2}>
                    <h2>2020-2022</h2>
                    <h3>Intermediate -Bipc</h3>
                    <p>Narayana juniour college</p>
                    <p>CGPA:9.2</p>
                </div2>
              <div3 style={styles.div3}>
                    <h2>2020</h2>
                    <h3>SSC - 10th</h3>
                    <p>Narayana english medium school </p>
                    <p>CGPA:10</p>
                </div3>
            </section>
            
        </main>
    )
}


const styles={
    main:{
        color:"white",
        backgroundColor:"#0F172A",
    },
    section:{
         backgroundColor: "#0F172A",
        height:"550px",
        width:"100%",
},
    div1:{
        padding:"0px 50px",
        color:"white",
        height:"50px",
        width:"35%",
        float:"left",
        textAlign:"end",
    },
    div2:{
        padding:"100px 187px" ,
        height:"80px",
        width:"35%",
        color:"white",
        float:"right",
    },
    div3:{
        paddingTop:"20px",
        padding:"0px 50px",
        height:"100px",
        width:"35%",
        textAlign:"end",
        color:"white",
        float:"left",
    },
    h1:{
        padding:"0px  100px",
        paddingTop:"20px",
        paddingBottom:"0px",
        color:"white",
    }
}