import type { Sokbar } from './typer'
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
