import { Component, OnDestroy, OnInit, Renderer2, Inject, AfterViewInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';

declare var RDStationForms: any;

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  patrocinadores = [
    {
      name: 'GLOBO',
      imageUrl: 'assets/images/globo.png',
      nivel: 'Platinum',
      link: 'https://www.globo.com/'
    },
    {
      name: 'Gino Terentim',
      imageUrl: 'assets/images/ginoterentim.png',
      nivel: 'Gold',
      link: 'https://ginoterentim.com/'
    },
     {
      name: 'K21',
      imageUrl: 'assets/images/k21.png',
      nivel: 'Gold',
      link: 'https://br.k21.global/'
    },
     {
      name: 'Businessmap',
      imageUrl: 'assets/images/businessmap.png',
      nivel: 'Gold',
      link: 'https://businessmap.io/'
    },
     {
      name: 'Taller',
      imageUrl: 'assets/images/taller.png',
      nivel: 'Gold',
      link: 'https://www.taller.net.br/'
    },
    {
      name: 'Os Agilistas',
      imageUrl: 'assets/images/osagilistasdti.png',
      nivel: 'Silver',
      link: 'https://osagilistas.com/'
    },
    {
      name: 'Improvee',
      imageUrl: 'assets/images/improvee.png',
      nivel: 'Silver',
      link: 'https://improvee.com.br/agile-brazil/'
    },
    {
      name: 'Elegant Garden',
      imageUrl: 'assets/images/elegantgarden.png',
      nivel: 'Silver',
      link: 'https://elegantgarden.software/'
    },
    {
      name: 'Iguassu Valley',
      imageUrl: 'assets/images/iguassu_valley.png',
      nivel: 'Local Partner',
      link: 'https://iguassuvalley.com/'
    },
    {
      name: 'UNIHUB Foz do Iguaçu',
      imageUrl: 'assets/images/unihub.png',
      nivel: 'Local Partner',
      link: 'https://foz-unihub.unioeste.br/'
    }
  ];

   get patrocinadoresOuro() {
    return this.patrocinadores.filter(patrocinador => patrocinador.nivel === 'Gold');
  }

   get patrocinadoresPrata() {
    return this.patrocinadores.filter(patrocinador => patrocinador.nivel === 'Silver');
  }

   get patrocinadoresPlatinum() {
    return this.patrocinadores.filter(patrocinador => patrocinador.nivel === 'Platinum');
  }

   get patrocinadoresLocalPartner() {
    return this.patrocinadores.filter(patrocinador => patrocinador.nivel === 'Local Partner');
  }
}
