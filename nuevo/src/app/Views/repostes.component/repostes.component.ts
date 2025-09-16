import { Component } from '@angular/core';
import { IUsuarioInterface } from '../../Interface/iusuario.interface';
import { ReporteService } from '../../service/reporte.service';
import { PdfService } from '../../service/pdf.service';

@Component({
  selector: 'app-repostes.component',
  imports: [],
  templateUrl: './repostes.component.html',
  styleUrl: './repostes.component.css'
})
export class RepostesComponent {
  cargando = false;
lista_usuarios: IUsuarioInterface[] = [];
constructor(private reporteService: ReporteService, private pdfServicio: PdfService){}

ngOnInit(): void{
  this.cargando=true;
  try{
    this.reporteService.todos().then((lista) => (this.lista_usuarios =lista));

  }catch (error){
    console.log (error);

  } finally{
    this.cargando=false;
  }
}
async generarPDF(){
  this.cargando = true
  try{
    if(this.lista_usuarios.length<0){
      this.reporteService.todos().then((lista) => (this.lista_usuarios = lista));
    }
    const blob = await this.pdfServicio.generarPDF(this.lista_usuarios);
    this.pdfServicio.descargarBlob(blob);
  } catch (e){
    console.log('error',e);
    alert("No se puede generar el PDF")
  } finally{
    this.cargando =false;
  }
}
}
