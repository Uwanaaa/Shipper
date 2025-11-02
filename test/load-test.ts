import http from 'k6/http'
import { check,sleep } from 'k6'

export const options = {
    vus: 40,
    duration: '30s'
}

export default function(){
    const res = http.get('')
}