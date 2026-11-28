import type { KassaRad, Order } from './typer'
import * as Constants from './constants'
import { beraknaOrder } from './Order'

let nummer = 0

export function nollstallKvittonummer(): void {
    nummer = 0
}

export function skapaKvitto(r: KassaRad[], k: string): string {
    nummer = nummer + 1
    const o = beraknaOrder(r, k)
    let s = 'KAFÉ KARDEMUMMA\n'
    s =
        s +
        'Kvitto nr ' +
        (nummer < 10 ? '00' + nummer : nummer < 100 ? '0' + nummer : nummer) +
        '\n'
    s = s + '----------------\n'
    for (let i = 0; i < o.rader.length; i++) {
        let a = o.rader[i].summa.toFixed(2).replace('.', ',')
        s = s + o.rader[i].namn + ': ' + a + ' kr\n'
    }
    s = s + '----------------\n'
    s = s + 'Delsumma: ' + o.delsumma.toFixed(2).replace('.', ',') + ' kr\n'
    if (o.rabatt > 0) {
        s = s + 'Rabatt: -' + o.rabatt.toFixed(2).replace('.', ',') + ' kr\n'
    }
    s = s + 'Varav moms: ' + o.moms.toFixed(2).replace('.', ',') + ' kr\n'
    s = s + 'Att betala: ' + o.total.toFixed(2).replace('.', ',') + ' kr'
    return s
}
