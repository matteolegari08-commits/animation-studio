// Body measurements in scene metres. Genres modify the light independently.
export const styles = {
  cartoon: {label:'Cartoon 3D', detail:'Testa grande, volumi morbidi, smalto satinato, gesti elastici', hip:.72, chest:.49, radius:.33, width:.205, limb:.072, sides:24, bounce:1.55, rough:.45, sky:0xffe6ce, sun:0xffdfbd, edge:0xffc686},
  cinema: {label:'Cinematic 3D', detail:'Adulto, spalle larghe, tessuti opachi, recitazione contenuta', hip:.94, chest:.54, radius:.134, width:.217, limb:.077, sides:20, bounce:.72, rough:.86, sky:0x9ebde3, sun:0xffd9be, edge:0x6edaff},
  retro: {label:'Low Poly Horror', detail:'Sagome sfaccettate, grana a pixel, movimento trattenuto', hip:.91, chest:.53, radius:.16, width:.21, limb:.08, sides:6, bounce:.5, rough:1, sky:0x698b9c, sun:0x94bdb9, edge:0x66c0cf},
  stick: {label:'Stickman 3D', detail:'Arti cilindrici, snodi sferici, contrasti netti, pose ampie', hip:.91, chest:.51, radius:.205, width:.132, limb:.052, sides:16, bounce:1.2, rough:.56, sky:0xe4cafa, sun:0xffdfb8, edge:0xff9465}
};
export const planned = ['Realistic 3D','Stylized Low Poly','Stickman 2D','Dark Fantasy'];
export const genres = {
  comedy:[1.65,2.1,1.5,1.05], thriller:[.83,1.75,2.3,.82],
  horror:[.32,.32,.6,.72], action:[1.45,2,2.4,1]
};
export function lighting({hemi,key,rim,fill},style,genre){
  const [ambient,direct,back,sat]=genres[genre];
  hemi.color.set(style.sky);
  hemi.groundColor.set(0x87768b);
  key.color.set(style.sun);
  rim.color.set(style.edge);
  hemi.intensity=ambient;
  key.intensity=direct;
  rim.intensity=back;
  fill.intensity=0;
  return {sat,heat:0,bloom:.23,exposure:.93,vig:.28};
}
