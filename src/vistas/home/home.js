import { html, LitElement } from 'lit-element';
import './tabla';
import './registro';

class Home extends LitElement{

    static get properties(){
        return{
            lista: { type: Array }
        }
    }

    constructor(){
        super();
        this.lista = [
            { nombre: 'Maria', apellidos: 'Garcia Perez', edad: 30 },
            { nombre: 'Pedro', apellidos: 'Rios Ruiz', edad: 25 },
            { nombre: 'Julia', apellidos: 'Lopez Duran', edad: 48 },
        ]
    }

    agregarAlista(event) {
        let newLista = Object.assign([], this.lista);
        newLista.push(event.detail);
        this.lista = newLista;
    }

    render(){
        return html`
        <wc-registro @guardarPersona="${this.agregarAlista}"></wc-registro>
        <wc-tabla .lista="${this.lista}"></wc-tabla>
    `
    }
}

window.customElements.define('wc-home', Home);