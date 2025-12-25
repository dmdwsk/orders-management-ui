import * as pages from './pages';
import config from 'config';

const result = {
    [pages.defaultPage]: `${config.UI_URL_PREFIX}/${pages.defaultPage}`,
    [pages.login]: `${config.UI_URL_PREFIX}/${pages.login}`,
    [pages.secretPage]: `${config.UI_URL_PREFIX}/${pages.secretPage}`,

    [pages.ordersList]: `${config.UI_URL_PREFIX}/orders`,
    [pages.orderDetails]: `${config.UI_URL_PREFIX}/orders/:id`,

    [pages.customersList]: `${config.UI_URL_PREFIX}/customers`,
    [pages.customerDetails]: `${config.UI_URL_PREFIX}/customers/:id`,


    [pages.entityDetails]: `${config.UI_URL_PREFIX}/entity/:entityType/:id`,
};

export default result;
