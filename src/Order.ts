import type { KassaRad, Order } from './typer'
import * as Constants from './constants'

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
