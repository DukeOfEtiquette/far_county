import React, { useState } from 'react';
import { COMBAT_TOOLS } from '../constants/combatTools';
import type { InventoryItem } from '../types';
import { Theme } from '../hooks/useTheme';
import { textClasses, bgClasses } from '../theme/styles';

          {items.map((it, i) => (
            <li key={i}>
              {typeof it === 'string' ? (
                <>
                  {it}{' '}
                  <button
                    onClick={() => remove(i)}
                    className="ml-1 text-red-500"
                  >
                    x
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => toggleLow(i)}
                    className={`mr-1 px-1 rounded text-xs ${bgClasses[theme]} ${textClasses[theme]}`}
                  >
                    {it.low ? 'Low' : 'Full'}
                  </button>
                  {it.name}{' '}
                  <button
                    onClick={() => remove(i)}
                    className="ml-1 text-red-500"
                  >
                    x
                  </button>
                </>
              )}
            </li>
          ))}
                    >
                      {it.low ? 'Low' : 'Full'}
                    </button>
                    {it.name}{' '}
                    <button
                      onClick={() => remove(i)}
                      className="ml-1 text-red-500"
                    >
                      x
                    </button>
                  </>
                )}
              </li>
            );
          })}
        setText={setText}
        add={add}
        theme={theme}
      />
    </div>
  );
};

export default InventorySelector;
