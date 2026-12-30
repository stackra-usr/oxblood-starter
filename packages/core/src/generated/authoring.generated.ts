/**
 * @layer core
 * @owner framework
 * @status stable
 *
 * Generated Oxblood verb declarations. Add application behavior in the domain modules.
 */

/** define verb. */
export const define = {
  /** Declares a rule unit. */
  rule<T>(spec: T): T {
    return spec;
  },
  /** Declares a schema unit. */
  schema<T>(spec: T): T {
    return spec;
  },
  /** Declares a repo unit. */
  repo<T>(spec: T): T {
    return spec;
  },
  /** Declares a view unit. */
  view<T>(spec: T): T {
    return spec;
  },
  /** Declares a migration unit. */
  migration<T>(spec: T): T {
    return spec;
  },
  /** Declares a model unit. */
  model<T>(spec: T): T {
    return spec;
  },
};

/** handle verb. */
export const handle = {
  /** Declares a query unit. */
  query<T>(spec: T): T {
    return spec;
  },
  /** Declares an action unit. */
  action<T>(spec: T): T {
    return spec;
  },
  /** Declares a tool unit. */
  tool<T>(spec: T): T {
    return spec;
  },
};

/** emit verb. */
export const emit = {
  /** Declares an event unit. */
  event<T>(spec: T): T {
    return spec;
  },
  /** Declares a on unit. */
  on<T>(spec: T): T {
    return spec;
  },
  /** Declares an audit unit. */
  audit<T>(spec: T): T {
    return spec;
  },
  /** Declares a store unit. */
  store<T>(spec: T): T {
    return spec;
  },
};

/** schedule verb. */
export const schedule = {
  /** Declares a job unit. */
  job<T>(spec: T): T {
    return spec;
  },
  /** Declares a cron unit. */
  cron<T>(spec: T): T {
    return spec;
  },
  /** Declares a workflow unit. */
  workflow<T>(spec: T): T {
    return spec;
  },
};

/** guard verb. */
export const guard = {
  /** Declares a policy unit. */
  policy<T>(spec: T): T {
    return spec;
  },
  /** Declares a check unit. */
  check<T>(spec: T): T {
    return spec;
  },
  /** Declares a tenant unit. */
  tenant<T>(spec: T): T {
    return spec;
  },
  /** Declares a flag unit. */
  flag<T>(spec: T): T {
    return spec;
  },
};
