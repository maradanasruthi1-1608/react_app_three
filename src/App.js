import React,{Component} from "react";
import PropsEx from "./PropsEx";
export default class App extends Component{
 render(){
  return(
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,430px)",gap:"40px",padding:"20px",background:"linear-gradient(135deg,#2d1b69,#c2185b)"}}>
        <PropsEx number={1} url="assets\OG.jfif" name="OG" rating={4.7}/>
        <PropsEx number={2} url="assets\Bahubali.jfif" name="Bahubali" rating={4.5}/>
        <PropsEx number={3} url="assets\Dc.jfif" name="DC" rating={4.9}/>
        <PropsEx number={4} url="assets\epic.jfif" name="Epic" rating={3.8}/>
        <PropsEx number={5} url="assets\mad.jfif" name="MAD" rating={4}/>
        <PropsEx number={6} url="assets\avengers.jfif" name="Avengers" rating={4.2}/>
        <PropsEx number={7} url="assets\scene.jfif" name="Scene" rating={4}/>
        <PropsEx number={8} url="assets\om.jfif" name="OM" rating={4.2}/>
        <PropsEx number={9} url="assets\withlove.jfif" name="With Love" rating={4}/>
        <PropsEx number={10} url="assets\hinanna.jfif" name="Hi Nanna" rating={4.9}/>
      </div>
  )
 }
}