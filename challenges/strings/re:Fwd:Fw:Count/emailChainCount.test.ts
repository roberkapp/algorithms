import {expect, test} from '@jest/globals';
import { emailChainCount } from './emailChainCount';

test('Given a subject: "Re: Meeting Notes" should return 1', () => {
    expect(emailChainCount("Re: Meeting Notes")).toBe(1);
});

test('Given a subject: "Meeting Notes" should return 0', () => {
    expect(emailChainCount("Meeting Notes")).toBe(0);
});

test('Given a subject: "Re: re: RE: rE: Meeting Notes" should return 4', () => {
    expect(emailChainCount("Re: re: RE: rE: Meeting Notes")).toBe(4);
});

test('Given a subject: "Re: Fwd: Re: Fw: Re: Meeting Notes" should return 5', () => {
    expect(emailChainCount("Re: Fwd: Re: Fw: Re: Meeting Notes")).toBe(5);
});

test('Given a subject: "re:Ref:fw:re:review:FW:Re:fw:report:Re:FW:followup:re:summary:Fwd:Re:fw:NextStep:RE:FW:re:Project:Fwd:Re:fw:Notes:RE:re:Update:FWD:Re:fw:Summary" should return 23', () => {
    expect(emailChainCount("re:Ref:fw:re:review:FW:Re:fw:report:Re:FW:followup:re:summary:Fwd:Re:fw:NextStep:RE:FW:re:Project:Fwd:Re:fw:Notes:RE:re:Update:FWD:Re:fw:Summary")).toBe(23);
});