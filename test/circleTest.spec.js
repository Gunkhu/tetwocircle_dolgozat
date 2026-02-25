/*
* File: circleTest.spec.js
* Author: Csorba Péter
* Copyright: 2026, Csorba Péter
* Group: Szoft I/N
* Date: 2026-02-25
* Github: https://github.com/Gunkhu
* Licenc: MIT
*/

import { calcArea } from "../src/circle.js";
import { expect } from "chai";
import assert from 'assert'

describe('Területszámítás tesztelése',()=>{
    it('rad_in_30_out_2827.43',()=>{
        const actual = calcArea(30)
        const expected = 2827.43

        expect(actual).closeTo(expected,0.1)
    })

    it('rad_in_35_out_3848.45',()=>{
        const actual = calcArea(35)
        const expected = 3848.45

        expect(actual).closeTo(expected,0.1)
    })

    it('rad_in_1_out_3.14',()=>{
        const actual = calcArea(1)
        const expected = 3.14

        expect(actual).closeTo(expected,0.1)
    })

    it('rad_in_10000000_out_314159265358979.31',()=>{
        const actual = calcArea(10000000)
        const expected = 314159265358979.31

        expect(actual).closeTo(expected,0.1)
    })
})

describe('Running into error',()=>{

    it('rad_in_0_out_error',()=>{
        const radius = 0
        assert.throws(()=>{
            calcArea(radius)
        })
    })


    it('rad_in_10000001_out_error',()=>{
        const radius = 10000001
        assert.throws(()=>{
            calcArea(radius)
        })
    })
})