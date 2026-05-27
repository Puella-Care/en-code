// this file belongs to /lib/ internally, and to `en-code` repo externally
// normally for l10n there should be a plain storage of template strings like `アクセルコンボを{{%n}}回発動` or whatever
// if templates somehow become less of maintenence burden and adequately flexible, this file might be abandoned
// right now it's not the case and it's too far from being the case to even consider

export const getMissionDescription = (mission, { charaList }) => {
  // yes, to be pedantically DRY, it should be new RegExp(`^(?<missionType>${Object.keys(tlMap).map(RegExp.escape).join('|')})(?<missionValue>.*)$`)
  // no, this is still preferable, because mission set is constant
  const { missionType, missionValue } = /^(?<missionType>ACTION_|CLEAR|COMBO_ACCELE_|COMBO_BLAST_|COMBO_CHARGE_|COUNT_CONNECT_|COUNT_MAGIA_|HP_|MEMBER_CHARA_|NOT_CONTINUE|NOT_DEAD|ONLY_DAMAGE_ATTRIBUTE_|ONLY_MEMBER_COUNT_|WAVE_)(?<missionValue>.*)$/.exec(mission)?.groups ?? {};
  const attributeMap = {
    FIRE: 'Flame',
    WATER: 'Aqua',
    TIMBER: 'Forest',
    LIGHT: 'Light',
    DARK: 'Dark',
    VOID: 'Void',
  };
  return {
    ACTION_: $ => `Clear within ${$} Turn(s)`,
    CLEAR: () => 'Clear',
    COMBO_ACCELE_: $ => `Use Accele Combo ${$} time(s)`,
    COMBO_BLAST_: $ => `Use Blast Combo ${$} time(s)`,
    COMBO_CHARGE_: $ => `Use Charge Combo ${$} time(s)`,
    COUNT_CONNECT_: $ => `Connect ${$} time(s)`,
    COUNT_MAGIA_: $ => `Use Magia ${$} time(s)`,
    HP_: $ => `Clear with ${$}% or more Total HP`,
    MEMBER_CHARA_: $ => `Clear with ${charaList.find(({ id }) => id === ($ | 0)).name} on your team`,
    NOT_CONTINUE: () => 'Clear without using a Continue',
    NOT_DEAD: () => 'Clear without losing any Magical Girls',
    ONLY_DAMAGE_ATTRIBUTE_: $ => `Clear using only ${attributeMap[$]} damage`,
    ONLY_MEMBER_COUNT_: $ => `Clear with team of ${$} Magical Girls or less`,
    WAVE_: $ => `Clear within ${$} Wave(s)`,
  }[missionType]?.(missionValue) ?? mission;
};
