import React from 'react'
import c from './c.png'
import css from './css.png'
import django from './django.png'
import excel from './excel.jfif'
import flask from './flask.png'
import git from './git hub.png'
import html from './html.jfif'
import java from './java.png'
import js from './js.jfif'
import ppt from './ppt.jpg'
import py from './py.jfif'
import ms from './ms word.png'
import mysql from './mysql.png'
import react from './react.png'
import pycharm from './pycharm.jfif'
import sql from './sql.jfif'
import vs from './vs.jfif'



export default function Page4(){
    return(
        <main style={{ backgroundColor:"whitesmoke"}}>
            <h1 style={{padding:"0px 40px"}}>Technical Skills</h1>
            <section style={styles.section}>
              <div style={styles.div}> 
                <center>
             What I Do<br/>
             <p style={{fontSize:"20px"}}> 
                Building web applications using modern technologies and tools
             </p>
                     </center>              
                     <figure style={styles.figure}>
                        <i class="devicon-python-plain colored"></i>

                    <img  style={styles.img} src={c}   alt="c"/>
                      <img  style={styles.img} src={py}   alt="py"/>
                       <img style={styles.img} src={html}   alt="html"/>
                        <img style={styles.img}  src={css}   alt="css"/>
                         <img  style={styles.img} src={js}   alt="js"/>
                          <img  style={styles.img} src={java}  alt="java" />
                           <img  style={styles.img} src={react}   alt="react"/>
                            <img  style={styles.img}src={excel}  alt="excel" />
                             <img  style={styles.img} src={ms}  alt="msword" />
                 <img  style={styles.img} src={django}  alt="django" />
                 <img  style={styles.img} src={flask}  alt="flask" />            
                 <img  style={styles.img} src={git}  alt="github" />
                 <img  style={styles.img} src={ppt}  alt="ppt" />
                 <img  style={styles.img} src={mysql}  alt="mysql" />
                 <img  style={styles.img}  src={pycharm}  alt="pycharm" />
                 <img style={styles.img}  src={sql} alt="sql" />
                 <img  style={styles.img} src={vs}  alt="vs code " />
                </figure>
              </div>
            </section>
           
        </main>
    )
}

const styles={
    section:{
        display:"flex",
        padding:"0px 150px",
    },
    div:{
        color:"white",
        backgroundColor:"#0F172A",
        padding:"20px 100px  0px",
        height:"550px",
        width:"950px",
        fontFamily:"bold",
        fontSize:"2em",
        borderRadius:"12px",
    },
    figure:{
       color:"white",
        backgroundColor:"#0F172A",
        padding:"0px 20px",
        height:"400px",
        width:"800px",
        borderRadius:"15px",
    },
    img:{
        height:"60px",
        width:"60px",
        padding:"20px 35px",
        paddingTop:"50px",
    }

}