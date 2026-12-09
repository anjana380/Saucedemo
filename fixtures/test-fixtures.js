import {HomePage} from "..//pages//HomePage"
import {test as basename,expect} from '@playwright/test'

export const test=basename.extend({
    home:async({page},use)=>
    {
        await use (new HomePage(page));
    }
})
export{expect};