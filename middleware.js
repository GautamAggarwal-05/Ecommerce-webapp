import {auth} from './app/_lib/auth';

export const middleware = auth;

export const config = {
    matcher: ['/admin/add-products','/cart','/admin/products','/admin'],
};



