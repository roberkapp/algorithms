import { expect, test } from '@jest/globals';
import { toScreamingSnakeCase } from './screamingSnakeCase';

test('Given a variable name: "userEmail" should return: "USER_EMAIL"', () => expect(toScreamingSnakeCase('userEmail')).toEqual('USER_EMAIL'));

test('Given a variable name: "UserPassword" should return: "USER_PASSWORD"', () => expect(toScreamingSnakeCase('UserPassword')).toEqual('USER_PASSWORD'));

test('Given a variable name: "user_id" should return: "USER_ID"', () => expect(toScreamingSnakeCase('user_id')).toEqual('USER_ID'));

test('Given a variable name: "user-address should return: "USER_ADDRESS"', () => expect(toScreamingSnakeCase('user-address')).toEqual('USER_ADDRESS'));
