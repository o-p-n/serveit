import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  it,
} from "@std/testing/bdd";
import { expect, use } from "@x/expecto/index.ts";
import mocked, { mock } from "@x/expecto/mocked.ts";
import { FakeTime } from "@std/testing/time";

use(mocked);

export {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  FakeTime,
  it,
  mock,
};
