// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// De anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

import type { KassaRad, Order, Sokbar } from './typer'
import * as Constants from './constants'
let nummer = 0

export function nollstallKvittonummer(): void {
    nummer = 0
}

export function beraknaOrder(radd: KassaRad[], kundKud: string): Order {
    let delsumma = 0
    let moms = 0
    let rabatt = 0
    const rader: { namn: string; summa: number }[] = []
    for (let i = 0; i < radd.length; i++) {
        let x = radd[i]
        let summa = x.pris * x.antal
        if (x.antal >= 10) {
            summa = summa - summa * Constants.Quantity_DISCOUNT
        }
        delsumma = delsumma + summa
        if (x.kategori === 'present') {
            moms =
                moms +
                (summa * Constants.CATEGORY_VAT.other) /
                    Constants.VAT_DIVISOR.standard
        } else {
            if (x.kategori === 'bakverk') {
                moms =
                    moms +
                    (summa * Constants.CATEGORY_VAT.bakverk) /
                        Constants.VAT_DIVISOR.reduced
            } else {
                if (x.kategori === 'lunch') {
                    moms =
                        moms +
                        (summa * Constants.CATEGORY_VAT.lunch) /
                            Constants.VAT_DIVISOR.reduced
                } else {
                    if (x.kategori === 'dryck') {
                        moms =
                            moms +
                            (summa * Constants.CATEGORY_VAT.dryck) /
                                Constants.VAT_DIVISOR.reduced
                    } else {
                        moms =
                            moms +
                            (summa * Constants.CATEGORY_VAT.other) /
                                Constants.VAT_DIVISOR.standard
                    }
                }
            }
        }
        rader.push({ namn: x.namn, summa: Math.round(summa * 100) / 100 })
    }
    if (kundKud === 'STUDENT') {
        rabatt = delsumma * Constants.SUBTOTAL_DISCOUNT.STUDENT
    } else if (kundKud === 'VÄNNER') {
        if (delsumma >= 100) {
            rabatt = delsumma * Constants.SUBTOTAL_DISCOUNT.VÄNNER
        } else {
            rabatt = 0
        }
    } else {
        rabatt = 0
    }
    let ratt = moms - moms * (rabatt / delsumma)
    if (delsumma === 0) {
        ratt = 0
    }
    let total = delsumma - rabatt
    return {
        delsumma: Math.round(delsumma * 100) / 100,
        rabatt: Math.round(rabatt * 100) / 100,
        moms: Math.round(ratt * 100) / 100,
        total: Math.round(total * 100) / 100,
        rader: rader
    }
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

export function sokRatter<T extends Sokbar>(
    meny: T[],
    q: string,
    filter?: string | null
): T[] {
    const res: T[] = []
    const qq = q.trim().toLowerCase()
    for (let i = 0; i < meny.length; i++) {
        let ok = true
        if (qq != '') {
            if (meny[i].namn.toLowerCase().indexOf(qq) === -1) {
                ok = false
            }
        }
        if (filter != undefined && filter != 'alla') {
            if (meny[i].kategori != filter) {
                ok = false
            }
        }
        if (ok) {
            res.push(meny[i])
        }
    }
    for (let a = 0; a < res.length; a++) {
        for (let b = a + 1; b < res.length; b++) {
            if (res[a].namn.localeCompare(res[b].namn, 'sv') > 0) {
                let tmp = res[a]
                res[a] = res[b]
                res[b] = tmp
            }
        }
    }
    return res
}
