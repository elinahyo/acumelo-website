  function assignedInstructorDemos(member) {
    const history = (content.mediaAssignments || []).filter(a => a.assignedInstructorId === member.id && a.placement === 'profile-demo');
    // Ownership does not identify the presenter. Missing/invalid assignments stay empty.
    return history.filter(a => a.status === 'active').map(assignment => {
      const asset = content.mediaCatalog?.[assignment.mediaId];
      if (!asset || asset.scope !== 'instructor' || asset.kind !== 'demo' || asset.assignedInstructorId !== member.id ||
          asset.fieldId !== assignment.fieldId || !member.teachingFieldIds.includes(assignment.fieldId) ||
          !member.media?.voiceId || asset.voiceId !== member.media.voiceId) return null;
      return {...asset, id:asset.mediaId, fieldIds:[assignment.fieldId]};
    }).filter(Boolean);
  }
