import { InternationalBankAccountNumber } from '@qowaiv/qowaiv';
import { QowaivIssueCode } from './QowaivError';
import { svo } from './Svo';

export const iban = () =>
    svo({
        type: InternationalBankAccountNumber,
        fromJson: InternationalBankAccountNumber.fromJSON,
        code: QowaivIssueCode.invalidIban,
    });
